import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { Category as CategoryModel } from '../../generated/prisma';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get(':id')
  async getCategoryById(@Param('id') id: string): Promise<CategoryModel | null> {
    return this.categoriesService.category({ id: Number(id) });
  }

  @Get()
  async getAllCategories(): Promise<CategoryModel[]> {
    return this.categoriesService.categories({});
  }

  @Post()
  async createCategory(
    @Body() categoryData: { name: string },
  ): Promise<CategoryModel> {
    return this.categoriesService.createCategory(categoryData);
  }

  @Put(':id')
  async updateCategory(
    @Param('id') id: string,
    @Body() categoryData: { name: string },
  ): Promise<CategoryModel> {
    return this.categoriesService.updateCategory({
      where: { id: Number(id) },
      data: categoryData,
    });
  }

  @Delete(':id')
  async deleteCategory(@Param('id') id: string): Promise<CategoryModel> {
    return this.categoriesService.deleteCategory({ id: Number(id) });
  }
}
