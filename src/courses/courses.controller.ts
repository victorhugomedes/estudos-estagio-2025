import { Body, Controller, Delete, Get, Param, Patch, Post, Res } from '@nestjs/common';
import path from 'path';
import { CoursesService } from './courses.service';

@Controller('courses')
export class CoursesController {

    //constructor(private readonly courseService: CoursesService) {}
    constructor(private readonly courseService: CoursesService) {}

    @Get()
    findAll(@Res() response){
        //this.courseService
        return response.status(200).json({message: 'Listagem de cursos'});
    }

    @Get(':id/:name')
    findOne(
        @Param('id') id: string, @Param('name') name: string){
        return `Listagem do curso com ID: ${id} e o nome do curso ${name}`;
    }

    @Post()
    create(@Body() body){
        return body; 
    }

    @Patch()
    update(@Param('id') id: string){
        return `Atualização do curso ${id}`;
    }

    @Delete('id')
    remove(@Param('id') id: string){
        return;
    }
}
