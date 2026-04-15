import { Module, forwardRef } from '@nestjs/common';
import { EnrollmentController } from './enrollment.controller';
import { EnrollmentService } from './enrollment.service';
import { CourseModule } from '../course/course.module';
import { NotificationModule } from '../notification/notification.module';

@Module({
  imports: [
    CourseModule,
    forwardRef(() => NotificationModule), // 🔥 MUST
  ],
  controllers: [EnrollmentController],
  providers: [EnrollmentService],
  exports: [EnrollmentService], // 🔥 MUST
})
export class EnrollmentModule {}