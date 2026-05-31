import aiosmtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from app.core.config import settings
from app.models.models import User, Note, Reminder
import asyncio


class EmailService:
    @staticmethod
    async def send_reminder_email(user: User, note: Note, reminder: Reminder) -> bool:
        """Send reminder email to user"""
        try:
            subject = f"📬 Hatırlatma: {note.title}"
            
            # HTML email template
            html_content = f"""
            <html>
                <body style="font-family: Arial, sans-serif; direction: rtl;">
                    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                        <h2 style="color: #333;">Merhaba {user.username}! 👋</h2>
                        <p style="font-size: 16px; color: #666;">
                            Belirlediğiniz hatırlatma zamanı geldi!
                        </p>
                        
                        <div style="background-color: #f0f0f0; padding: 15px; border-radius: 5px; margin: 20px 0;">
                            <h3 style="color: #333; margin-top: 0;">📝 Not: {note.title}</h3>
                            <p style="color: #666; white-space: pre-wrap;">{note.content or 'İçerik yok'}</p>
                        </div>
                        
                        <p style="font-size: 14px; color: #999;">
                            Hatırlatma Tarihi: {reminder.reminder_date.strftime('%d.%m.%Y %H:%M')}
                        </p>
                        
                        <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
                        <p style="font-size: 12px; color: #999; text-align: center;">
                            Bu bir otomatik e-mail iletişimidir. Lütfen yanıt vermeyin.
                        </p>
                    </div>
                </body>
            </html>
            """
            
            # Create message
            message = MIMEMultipart("alternative")
            message["Subject"] = subject
            message["From"] = settings.SENDER_EMAIL
            message["To"] = user.email
            
            # Attach HTML part
            message.attach(MIMEText(html_content, "html", "utf-8"))
            
            # Send email
            async with aiosmtplib.SMTP(hostname=settings.SMTP_SERVER, port=settings.SMTP_PORT) as smtp:
                await smtp.login(settings.SENDER_EMAIL, settings.SENDER_PASSWORD)
                await smtp.send_message(message)
            
            return True
        except Exception as e:
            print(f"Email gönderme hatası: {e}")
            return False

    @staticmethod
    def send_reminder_email_sync(user: User, note: Note, reminder: Reminder) -> bool:
        """Synchronous wrapper for sending reminder email"""
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)
        try:
            return loop.run_until_complete(
                EmailService.send_reminder_email(user, note, reminder)
            )
        finally:
            loop.close()
