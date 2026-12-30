import {
    Controller,
    Get,
    Post,
    Body,
} from '@nestjs/common';

import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { type Article } from './article.interface';

@Controller('articles')
export class ArticlesController {
    constructor(
        private readonly articlesService: ArticlesService,
    ) {}

    @Get()
    findAll(): Article[] {
    return this.articlesService.findAll();
    }

    @Post()
    create(@Body() dto: CreateArticleDto): Article {
    return this.articlesService.create(dto);
    }
}
