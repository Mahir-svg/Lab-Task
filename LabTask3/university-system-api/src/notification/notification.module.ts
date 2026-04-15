import { Module, forwardRef } from '@nestjs/common';
import { NotificationController } from './notification.controller';
import { NotificationService } from './notification.service';
import { EnrollmentModule } from '../enrollment/enrollment.module';

@Module({
  imports: [
    forwardRef(() => EnrollmentModule), // 🔥 MUST
  ],
  controllers: [NotificationController],
  providers: [NotificationService],
  exports: [NotificationService], // 🔥 MUST
})
export class NotificationModule {}