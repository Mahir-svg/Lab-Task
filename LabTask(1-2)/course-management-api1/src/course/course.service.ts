import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseService {

  getAllCourses() {
    return {
      message: "All courses fetched successfully",
      data: [],
    };
  }

  getCourseById(id: string) {
    return {
      message: "Course fetched successfully",
      id,
    };
  }

  createCourse(dto: CreateCourseDto) {
    return {
      message: "Course created successfully",
      data: dto,
    };
  }

  updateCourse(id: string, dto: UpdateCourseDto) {
    return {
      message: "Course updated successfully",
      id,
      data: dto,
    };
  }

 patchCourse(id: number, dto: UpdateCourseDto) {
  const updatedCourse = {
    id,
    ...dto
  };

  return {
    message: "Course patched successfully",
    data: updatedCourse
  };
}



courses = [
  { id: 1, name: "Course 1" },
  { id: 2, name: "Course 2" }
];

deleteCourse(id: number) {
  const index = this.courses.findIndex(course => course.id === id);

  // ❌ not found
  if (index === -1) {
    return {
      message: "Course not found"
    };
  }

  // ✅ found → delete
  const deletedCourse = this.courses.splice(index, 1);

  return {
    message: "Course deleted successfully",
    data: deletedCourse[0]
  };
}

  uploadCourseMaterial(id: string, file: Express.Multer.File) {
    return {
      message: "Material uploaded successfully",
      courseId: id,
      filename: file.filename,
      path: file.path,
    };
  }
}
