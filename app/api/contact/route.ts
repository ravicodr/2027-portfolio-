import { NextRequest, NextResponse, after } from 'next/server';
import { Resend } from 'resend';
import connectDB from '@/lib/mongodb';
import Contact from '@/models/Contact';
import { z } from 'zod';

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000, 'Message is too long'),
  projectType: z.string().max(80).optional(),
  budget: z.string().max(80).optional(),
  timeline: z.string().max(80).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate input
    const validatedData = contactSchema.parse(body);

    // Save to MongoDB after the response is sent, so a slow or unreachable database never delays the visitor
    after(async () => {
      try {
        await connectDB();
        await Contact.create(validatedData);
      } catch (dbError) {
        console.warn('MongoDB unavailable, skipping DB save:', dbError);
      }
    });

    // Send email via Resend — this is the critical step
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: 'Contact form is not available yet. Please email me directly.' },
        { status: 503 }
      );
    }
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error: sendError } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      replyTo: validatedData.email,
      to: process.env.CONTACT_EMAIL || 'rjadha757@gmail.com',
      subject: `New Contact: ${validatedData.subject.replace(/[\r\n]+/g, ' ')}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #6366f1;">New Contact Form Submission</h2>
          <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${esc(validatedData.name)}</p>
            <p><strong>Email:</strong> ${esc(validatedData.email)}</p>
            <p><strong>Subject:</strong> ${esc(validatedData.subject)}</p>
            <p><strong>Project type:</strong> ${esc(validatedData.projectType || 'Not given')}</p>
            <p><strong>Budget:</strong> ${esc(validatedData.budget || 'Not given')}</p>
            <p><strong>Timeline:</strong> ${esc(validatedData.timeline || 'Not given')}</p>
          </div>
          <div style="background: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
            <h3>Message:</h3>
            <p style="line-height: 1.6; white-space: pre-wrap;">${esc(validatedData.message)}</p>
          </div>
          <p style="color: #6b7280; font-size: 12px; margin-top: 20px;">
            Received at ${new Date().toLocaleString()}
          </p>
        </div>
      `,
    });

    if (sendError) {
      console.error('Resend error:', sendError);
      return NextResponse.json(
        { error: 'Could not send your request. Please email me directly.' },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { message: 'Message sent successfully!' },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Contact API error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: error.message || 'Failed to send message' },
      { status: 500 }
    );
  }
}
