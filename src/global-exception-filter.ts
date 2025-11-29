import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { BaseExceptionFilter, HttpAdapterHost } from '@nestjs/core';
import { SentryExceptionCaptured } from '@sentry/nestjs';

@Catch()
export class GlobalExceptionFilter
  extends BaseExceptionFilter
  implements ExceptionFilter
{
  constructor(public override readonly httpAdapterHost: HttpAdapterHost) {
    super();
  }

  @SentryExceptionCaptured()
  override catch(exception: any, host: ArgumentsHost): void {
    if (exception instanceof HttpException) {
      console.log(`${exception.name}: ${exception.message}`);
    } else {
      console.log(exception);
    }

    super.catch(exception, host);
  }
}
