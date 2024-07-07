import { IsNumber, IsOptional, IsString } from "class-validator";

export class UpdateVenueDto {
  @IsString()
  @IsOptional()
  name: String;

  @IsString()
  @IsOptional()
  place: String;

  @IsNumber()
  @IsOptional()
  cost: Number;

  @IsNumber()
  @IsOptional()
  contact: Number;

  image: { name: string; data: Buffer; contentType: string };
}
