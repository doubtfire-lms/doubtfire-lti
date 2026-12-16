import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3001;
const INTERNAL_PORT = Number(process.env.INTERNAL_PORT || 3003);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DEBUG = process.env.DEBUG?.toLowerCase() === 'true';

if (!process.env.API_HOST) throw 'API_HOST is not defined';
if (!process.env.APP_HOST) throw 'APP_HOST is not defined';
const API_HOST = process.env.API_HOST;
const APP_HOST = process.env.APP_HOST;

// MongoDB Configuration
if (!process.env.DB_HOST) throw 'DB_HOST is not defined';
if (!process.env.DB_NAME) throw 'DB_NAME is not defined';
const DB_HOST = process.env.DB_HOST;
const DB_NAME = process.env.DB_NAME;
const DB_USER: string | undefined = process.env.DB_USER;
const DB_PASS: string | undefined = process.env.DB_PASS;

// LTI Configuration
if (!process.env.LTI_KEY) throw 'LTI_KEY is not defined';
if (!process.env.LTI_SHARED_API_SECRET) throw 'LTI_SHARED_API_SECRET is not defined';
const LTI_KEY = process.env.LTI_KEY;
const LTI_SHARED_API_SECRET = process.env.LTI_SHARED_API_SECRET;
// Anyone holding this secret can sign in to OnTrack as any user
if (
  Buffer.byteLength(LTI_SHARED_API_SECRET) < 32 ||
  LTI_SHARED_API_SECRET === 'your-secret-lti-shared-api-secret'
) {
  throw 'LTI_SHARED_API_SECRET must be at least 32 bytes and not the example value. Generate one with `openssl rand -hex 32`';
}
// Same name as in the Rails API; INTERNAL_SYNC_KEY is the old name, still read for existing deployments
const LTI_INTERNAL_SYNC_KEY: string | undefined =
  process.env.LTI_INTERNAL_SYNC_KEY || process.env.INTERNAL_SYNC_KEY;
const LTI_GRADE_RATIONALE_ENABLED =
  (process.env.LTI_GRADE_RATIONALE_ENABLED ?? 'true').toLowerCase() === 'true';

const LTI_RATE_LIMIT_WINDOW_MS = Number(process.env.LTI_RATE_LIMIT_WINDOW_MS ?? 60_000);
const LTI_LAUNCH_RATE_LIMIT_MAX = Number(process.env.LTI_LAUNCH_RATE_LIMIT_MAX ?? 20);
const LTI_API_RATE_LIMIT_MAX = Number(process.env.LTI_API_RATE_LIMIT_MAX ?? 120);

const LTI_COOKIES_SECURE =
  (process.env.LTI_COOKIES_SECURE ?? String(IS_PRODUCTION)).toLowerCase() === 'true';
const sameSite = (
  process.env.LTI_COOKIES_SAMESITE ?? (IS_PRODUCTION ? 'none' : 'lax')
).toLowerCase();
if (!['lax', 'strict', 'none'].includes(sameSite)) {
  throw 'LTI_COOKIES_SAMESITE must be lax, strict or none';
}
const LTI_COOKIES_SAMESITE = sameSite as 'lax' | 'strict' | 'none';

// Platform Configuration
if (!process.env.PLATFORM_URL) throw 'PLATFORM_URL is not defined';
if (!process.env.PLATFORM_NAME) throw 'PLATFORM_NAME is not defined';
if (!process.env.PLATFORM_CLIENT_ID) throw 'PLATFORM_CLIENT_ID is not defined';
if (!process.env.PLATFORM_AUTHENTICATION_ENDPOINT)
  throw 'PLATFORM_AUTHENTICATION_ENDPOINT is not defined';
if (!process.env.PLATFORM_ACCESS_TOKEN_ENDPOINT)
  throw 'PLATFORM_ACCESS_TOKEN_ENDPOINT is not defined';
if (!process.env.PLATFORM_AUTHCONFIG_METHOD) throw 'PLATFORM_AUTHCONFIG_METHOD is not defined';
if (!process.env.PLATFORM_AUTHCONFIG_KEY) throw 'PLATFORM_AUTHCONFIG_KEY is not defined';

const PLATFORM_URL = process.env.PLATFORM_URL;
const PLATFORM_COURSE_URL = process.env.PLATFORM_COURSE_URL;
const PLATFORM_NAME = process.env.PLATFORM_NAME;
const PLATFORM_CLIENT_ID = process.env.PLATFORM_CLIENT_ID;
const PLATFORM_AUTHENTICATION_ENDPOINT = process.env.PLATFORM_AUTHENTICATION_ENDPOINT;
const PLATFORM_ACCESS_TOKEN_ENDPOINT = process.env.PLATFORM_ACCESS_TOKEN_ENDPOINT;
const PLATFORM_AUTHCONFIG_METHOD = process.env.PLATFORM_AUTHCONFIG_METHOD;
const PLATFORM_AUTHCONFIG_KEY = process.env.PLATFORM_AUTHCONFIG_KEY;

export const Config = {
  PORT,
  INTERNAL_PORT,
  API_HOST,
  APP_HOST,

  DB_HOST,
  DB_NAME,
  DB_USER,
  DB_PASS,

  LTI_KEY,
  LTI_SHARED_API_SECRET,
  LTI_INTERNAL_SYNC_KEY,
  LTI_GRADE_RATIONALE_ENABLED,
  LTI_RATE_LIMIT_WINDOW_MS,
  LTI_LAUNCH_RATE_LIMIT_MAX,
  LTI_API_RATE_LIMIT_MAX,
  LTI_COOKIES_SECURE,
  LTI_COOKIES_SAMESITE,

  PLATFORM_URL,
  PLATFORM_COURSE_URL,
  PLATFORM_NAME,
  PLATFORM_CLIENT_ID,
  PLATFORM_AUTHENTICATION_ENDPOINT,
  PLATFORM_ACCESS_TOKEN_ENDPOINT,
  PLATFORM_AUTHCONFIG_METHOD,
  PLATFORM_AUTHCONFIG_KEY,

  IS_PRODUCTION,
  DEBUG,
};
