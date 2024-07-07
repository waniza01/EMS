import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadRequestException,
} from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { Observable, from } from "rxjs";
import { catchError, map, switchMap } from "rxjs/operators";
import { CreateEventDto } from "src/event/dtos/create-event.dto";

@Injectable()
export class NoFilesInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();

    let dtoInstance;
    if (request.body && typeof request.body === "object") {
      const parsedBody = {};
      for (const key in request.body) {
        if (Object.prototype.hasOwnProperty.call(request.body, key)) {
          try {
            parsedBody[key] = JSON.parse(request.body[key]);
          } catch (e) {
            // Keep the original value if it's not JSON
            parsedBody[key] = request.body[key];
          }
        }
      }

      request.body = plainToInstance(CreateEventDto, parsedBody);
    }

    return next.handle().pipe(
      catchError((err) => {
        throw new BadRequestException(err.message);
      })
    );
  }
}
