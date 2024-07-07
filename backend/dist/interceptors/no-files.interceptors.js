"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoFilesInterceptor = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const operators_1 = require("rxjs/operators");
const create_event_dto_1 = require("../event/dtos/create-event.dto");
let NoFilesInterceptor = class NoFilesInterceptor {
    intercept(context, next) {
        const request = context.switchToHttp().getRequest();
        let dtoInstance;
        if (request.body && typeof request.body === "object") {
            const parsedBody = {};
            for (const key in request.body) {
                if (Object.prototype.hasOwnProperty.call(request.body, key)) {
                    try {
                        parsedBody[key] = JSON.parse(request.body[key]);
                    }
                    catch (e) {
                        parsedBody[key] = request.body[key];
                    }
                }
            }
            request.body = (0, class_transformer_1.plainToInstance)(create_event_dto_1.CreateEventDto, parsedBody);
        }
        return next.handle().pipe((0, operators_1.catchError)((err) => {
            throw new common_1.BadRequestException(err.message);
        }));
    }
};
exports.NoFilesInterceptor = NoFilesInterceptor;
exports.NoFilesInterceptor = NoFilesInterceptor = __decorate([
    (0, common_1.Injectable)()
], NoFilesInterceptor);
//# sourceMappingURL=no-files.interceptors.js.map