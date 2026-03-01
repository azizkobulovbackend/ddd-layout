import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class HashService {
  hash(password: string): string {
    return crypto.createHash('md5').update(password).digest('hex');
  }

  compare(password: string, hashed: string): boolean {
    return this.hash(password) === hashed;
  }
}
