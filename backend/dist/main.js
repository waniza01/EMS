"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const bodyParser = require("body-parser");
const multer = require("multer");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { cors: true });
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));
    const upload = multer();
    app.use("/api/event/", upload.none(), (req, res, next) => {
        next();
    });
    app.setGlobalPrefix("/api");
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
    }));
    await app.listen(5000);
}
bootstrap();
//# sourceMappingURL=main.js.map