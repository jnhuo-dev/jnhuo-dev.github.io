import type { FirebaseOptions } from "firebase/app";

/**
 * Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)에 나오는 firebaseConfig 값을 그대로 붙여넣는다.
 * 비어 있으면 로그인 버튼이 꺼지고 "설정 전" 안내가 나온다.
 *
 * 이 값은 비밀번호가 아니라 "어느 Firebase 프로젝트인지" 알려주는 주소라서 저장소에 올려도 된다.
 * 서비스 계정 키(private_key가 들어 있는 JSON)는 비밀이므로 절대 여기에 넣지 않는다.
 */
export const firebaseConfig: FirebaseOptions = {
  apiKey: "AIzaSyDCIcLfDuY11GT0-MDgiDNR6xFHg8aN7Yo",
  authDomain: "portpolio-test.firebaseapp.com",
  projectId: "portpolio-test",
  storageBucket: "portpolio-test.firebasestorage.app",
  messagingSenderId: "781087056163",
  appId: "1:781087056163:web:5799eb3004c3ad43942c96",
  measurementId: "G-2R4SP7F179",
};

export const firebaseReady = Boolean(firebaseConfig.apiKey && firebaseConfig.authDomain);
