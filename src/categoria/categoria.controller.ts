import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { CategoriaService } from './categoria.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Categorias')
@Controller('/categorias')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  @Post()
  @ApiOperation({ summary: 'Criar uma nova categoria.' })
  @ApiResponse({ status: 201, description: 'Categoria criada com sucesso!' })
  create(@Body() createCategoriaDto: CreateCategoriaDto) {
    return this.categoriaService.create(createCategoriaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas as categorias.' })
  @ApiResponse({ status: 200, description: 'Lista de categorias retornada!' })
  findAll() {
    return this.categoriaService.findAll();
  }

  @Get('/:id')
  @ApiOperation({ summary: 'Buscar categoria por ID.' })
  @ApiResponse({ status: 200, description: 'Categoria encontrada!' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.categoriaService.findOne(id);
  }

  @Get('/nome/:nome')
  @ApiOperation({ summary: 'Buscar categoria pelo nome.' })
  @ApiResponse({ status: 200, description: 'Busca realizada com sucesso!' })
  findByNome(@Param('nome') nome: string) {
    return this.categoriaService.findByNome(nome);
  }

  @Patch('/:id')
  @ApiOperation({ summary: 'Atualizar categoria.' })
  @ApiResponse({
    status: 200,
    description: 'Categoria atualizada com sucesso!',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCategoriaDto: UpdateCategoriaDto,
  ) {
    return this.categoriaService.update(id, updateCategoriaDto);
  }

  @Delete('/:id')
  @ApiOperation({ summary: 'Deletar categoria.' })
  @ApiResponse({ status: 200, description: 'Categoria deletada com sucesso!' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.categoriaService.remove(id);
  }
}
