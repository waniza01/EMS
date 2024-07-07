import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { AuthGuard } from "src/guards/AuthGuard";
import { EventService } from "./event.service";
import { CreateEventDto } from "./dtos/create-event.dto";
import { MyRequest } from "src/GlobalTypes/Request";
import { NoFilesInterceptor } from "src/interceptors/no-files.interceptors";
// import { NoFilesInterceptor } from "@nestjs/platform-express";

@Controller("event")
@UseGuards(AuthGuard)
export class EventController {
  constructor(private eventService: EventService) {}

  @Post()
  @UseInterceptors(NoFilesInterceptor)
  add(@Req() request: MyRequest) {
    return this.eventService.add(request.body, request.id);
  }

  @Get()
  getAll(@Req() request: MyRequest) {
    return this.eventService.getAll(request.id, request.role);
  }

  @Get("/:id")
  getbyId(@Param("id") id: String) {
    return this.eventService.getById(id);
  }
}
