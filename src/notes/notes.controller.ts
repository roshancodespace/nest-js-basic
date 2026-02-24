import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { NotesService } from './notes.service';
import type { Note } from './note.interface';
import { JwtAuthGaurd } from 'src/auth/jwt-auth-gaurd';

@Controller('notes')
export class NotesController {
    constructor(private readonly notesService: NotesService) { }

    @UseGuards(JwtAuthGaurd)
    @Post()
    create(
        @Body('title') title: string,
        @Body('content') content: string
    ): Note {
        return this.notesService.create(title, content)
    }

    @UseGuards(JwtAuthGaurd)
    @Get()
    findAll(): Note[] {
        return this.notesService.findAll()
    }

    @UseGuards(JwtAuthGaurd)
    @Get(":id")
    findOne(@Param('id') id: string) {
        return this.notesService.findOne(id)
    }

    @UseGuards(JwtAuthGaurd)
    @Put(':id')
    update(
        @Param('id') id: string,
        @Body('title') title: string,
        @Body('content') content: string
    ): Note {
        return this.notesService.update(id, title, content)
    }

    @UseGuards(JwtAuthGaurd)
    @Delete(":id")
    remove(@Param('id') id: string): void {
        this.notesService.remove(id)
    }
}
