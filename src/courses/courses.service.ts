import { HttpException, Injectable, NotFoundException } from '@nestjs/common';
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
        //Isso percorre o array this.courses e retorna o primeiro curso cujo id seja igual ao parâmetro recebido.
        const courseTwo = this.courses.find(course => course.id === id);
        if(!courseTwo){
            throw new NotFoundException(`Course Id ${id}, not found`);
          //throw new HttpException(`Course Id ${id}, not found`);
        }
        return courseTwo;
    }

    create(createCourseDTO: any){
        return this.courses.push(createCourseDTO);
    }

    update(id: number, updateCoursesDTO: any){
        //busca course existente com id
        const existiCourse = this.findOne(id);
        //se existe um id 
        if(existiCourse as any){
            //procura o índice do course no array com base no id
           const index = this.courses.findIndex(course => course.id === id);
           this.courses[index] = {
            id, 
            ...updateCoursesDTO,
           };

           return this.courses[index];
        }

    }

    remove(id: number){
        //const index = this.remove.findIndex(Course => Course.id === id)
        const index = this.courses.findIndex(course => course.id === id);
        if(index >= 0){
            this.courses.splice(index, 1);
        }
    }
}
