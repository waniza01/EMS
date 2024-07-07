import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import * as bodyParser from "body-parser";
import * as multer from "multer";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

  // Enable body parsing
  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({ extended: true }));

  // Multer configuration
  const upload = multer();

  //Middleware for APIs without file uploads
  app.use("/api/event/", upload.none(), (req, res, next) => {
    // Your middleware logic here
    next();
  });

  app.setGlobalPrefix("/api");
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    })
  );

  await app.listen(5000);
}
bootstrap();
