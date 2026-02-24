import { Injectable, NotFoundException } from '@nestjs/common';
import { Note } from './note.interface';
import { randomUUID } from 'crypto';

@Injectable()
export class NotesService {
    private notes: Note[] = [];

    create(title: string, content: string): Note {
        const newNote: Note = {
            id: randomUUID(),
            title,
            content,
            createdAt: new Date()
        }

        this.notes.push(newNote);
        return newNote
    }

    findAll(): Note[] {
        return this.notes
    }

    findOne(id: string): Note {
        const note =  this.notes.find((note) => note.id == id)
        if (!note) throw new NotFoundException('Note not found')
        return note;
    }

    update(id: string, title: string, content: string): Note {
        const note = this.findOne(id)
        note.title = title
        note.content = content
        return note
    }

    remove(id: string): void {
        const index = this.notes.findIndex((note) => note.id == id)
        if (index !== -1) throw new NotFoundException('Note not found')
        this.notes.splice(index, 1)
    }
}
