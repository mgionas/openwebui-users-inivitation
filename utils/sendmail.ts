'use server'
import {SendSmtpEmail, TransactionalEmailsApi, TransactionalEmailsApiApiKeys} from "@getbrevo/brevo"
import {render} from '@react-email/render'
import {InvitationTemplate} from "@/emails/invitation-template"
import {createElement} from "react";

interface SendEmailParams {
	to: {
		email: string
		name: string
	}
	subject?: string
	templateData?: any  // Data to pass to your email template
}

interface EmailResult {
	success: boolean
	messageId?: string
	error?: any
}

export async function sendMail({to, subject, templateData}: SendEmailParams): Promise<EmailResult> {

	try {
		// Initialize API
		const emailAPI = new TransactionalEmailsApi();
		emailAPI.setApiKey(TransactionalEmailsApiApiKeys.apiKey, process.env.BREVO_API_KEY!);

		// Render email template
		const emailElement = createElement(InvitationTemplate, {name:to.name, email: to.email, password: templateData.password})
		const html = await render(emailElement)

		// Create message
		const message = new SendSmtpEmail()
		message.subject = subject
		message.sender = {
			name: "Silk Digital Team",
			email: "digital@silkroad.ge"
		}
		message.to = [to]
		message.htmlContent = html

		// Send email and wait for result
		const response = await emailAPI.sendTransacEmail(message)

		return {success: true}

	} catch (error) {
		console.error('Failed to send email:', error)
		return {success: false}
	}
}