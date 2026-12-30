import {
    Injectable,
    BadRequestException,
} from '@nestjs/common';

import { Article } from './article.interface';
import { CreateArticleDto } from './dto/create-article.dto';

@Injectable()
export class ArticlesService {
    private readonly articles: Article[] = [];
    private nextId = 1;

    findAll(): Article[] {
    return [...this.articles];
    }

    create(dto: CreateArticleDto): Article {

    if (
        typeof dto?.title !== 'string' ||
        dto.title.trim() === ''
    ) {
        throw new BadRequestException(
        'Название статьи не может быть пустым',
        );
    }

    if (
        typeof dto?.author !== 'string' ||
        dto.author.trim() === ''
    ) {
        throw new BadRequestException(
        'Имя автора не может быть пустым',
        );
    }

    const article: Article = {
        id: this.nextId++,
        title: dto.title.trim(),
        author: dto.author.trim(),
    };


    this.articles.push(article);


    return article;
    }
}
