import { Controller, Get, Param } from '@nestjs/common';
import path from 'path';

@Controller('courses')
export class CoursesController {
    @Get()
    findAll(){
        return "Listagem de cursos";
    }

    @Get(':id')
    findOne(
        @Param('id') id: string){
        return `Listagem do curso com ID: ${id}`;
    }
}
