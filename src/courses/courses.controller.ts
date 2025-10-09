import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Put, Res } from '@nestjs/common';
import path from 'path';
import { CoursesService } from './courses.service';

@Controller('courses')
export class CoursesController {

    
    constructor(private readonly courseService: CoursesService) {}

    @Get()
    findAll(){
        //this.courseService
        //return response.status(200).json({message: 'Listagem de cursos'});
        return this.courseService.findAll();
    }

    @Get(':id')
    findOne(
        @Param('id') id: number){
        return this.courseService.findOne(+id);
    }

    @Post()
    create(@Body() body){
        return this.courseService.create(body); 
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() body){
        return this.courseService.update(+id, body);
    }

    //HttpCode(HttpStatus.NO_CONTENT)
    @HttpCode(HttpStatus.NO_CONTENT)
    @Delete(':id')
    remove(@Param('id') id: number){
        return this.courseService.remove(+id);
    }
}
