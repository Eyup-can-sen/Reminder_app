from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.interval import IntervalTrigger
from app.core.database import SessionLocal
from app.services.services import ReminderService
from app.services.email_service import EmailService
import logging

logger = logging.getLogger(__name__)


def check_and_send_reminders():
    """Background job to check and send pending reminders"""
    db = SessionLocal()
    try:
        pending_reminders = ReminderService.get_pending_reminders(db)
        
        for reminder in pending_reminders:
            try:
                # Send email
                success = EmailService.send_reminder_email_sync(
                    reminder.user,
                    reminder.note,
                    reminder
                )
                
                if success:
                    # Mark reminder as sent
                    ReminderService.mark_reminder_as_sent(db, reminder)
                    logger.info(f"Hatırlatma {reminder.id} başarıyla gönderildi")
                else:
                    logger.error(f"Hatırlatma {reminder.id} gönderilemedi")
            except Exception as e:
                logger.error(f"Hatırlatma {reminder.id} işlenirken hata: {e}")
    finally:
        db.close()


def start_scheduler():
    """Start the background scheduler"""
    scheduler = BackgroundScheduler()
    
    # Check for reminders every 1 minute
    scheduler.add_job(
        check_and_send_reminders,
        trigger=IntervalTrigger(minutes=1),
        id="reminder_scheduler",
        name="Check and send reminders",
        replace_existing=True
    )
    
    scheduler.start()
    logger.info("Hatırlatma scheduler başlatıldı")
    return scheduler
