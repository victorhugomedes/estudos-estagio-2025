import { Injectable } from '@nestjs/common';
import { Course } from './courses.entity';

@Injectable()
export class CoursesService {
    private courses: Course[] = [
        {
            id: 1, 
            name: 'NestJS', 
            description: 'Curso do framework NestJS', 
            tags: ['node.js', 'nestjs', 'javascript', 'typescript']
        }
    ]
    findAll(){
        return this.courses;
    }

    findOne(id: number){
        //return this.courses.find(Course => this.courses.id === id);
        return this.courses.find(course => course.id === id)
    }

    create(createCourseDTO: any){
        return this.courses.push(createCourseDTO);
    }


}
