import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtService {
  sign(payload: { id: string; login: string }): string {
    return jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: '1h',
    });
  }
}
