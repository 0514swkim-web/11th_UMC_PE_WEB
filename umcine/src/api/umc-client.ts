import ky from "ky";
import { env } from "../config/env";

// 우리 Spring 서버(umc-web-be/movie). 다른 origin이라 서버의 CORS 허용이 필요함
export const umcClient = ky.create({
  // 10주차: 배포 환경 값은 "/umc-api"처럼 상대 경로라서, 지금 접속한 주소를 기준으로 완성함
  baseUrl: new URL(
    `${env.umcApiBaseUrl}/`,
    typeof window === "undefined" ? "http://localhost" : window.location.origin,
  ).href,
  // 로컬 서버가 꺼져 있을 때 재시도로 기다리지 않고 바로 오류를 보여 주기
  retry: 0,
});
