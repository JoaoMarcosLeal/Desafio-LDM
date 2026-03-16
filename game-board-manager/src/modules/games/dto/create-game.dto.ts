import {
  IsString,
  IsInt,
  IsUrl,
  IsArray,
  IsOptional,
  Min,
} from 'class-validator';

export class CreateGameDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsInt()
  releaseYear: number;

  @IsInt()
  @Min(1)
  minPlayers: number;

  @IsInt()
  @Min(1)
  maxPlayers: number;

  @IsInt()
  @Min(1)
  playingTime: number;

  @IsUrl()
  imageUrl: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  categoryIds?: string[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  mechanicIds?: string[];
}
