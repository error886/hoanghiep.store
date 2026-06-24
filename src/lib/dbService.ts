/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  deleteDoc,
  writeBatch
} from 'firebase/firestore';
import { db } from './firebase';
import { Product, Article, SimOrder, WifiOrder, RepairOrder } from '../types';
import { APPLE_PRODUCTS, BLOG_ARTICLES } from '../data';

// Helper to seed a collection if it is empty
async function seedCollectionIfEmpty<T extends { id: string }>(
  collectionName: string, 
  defaultData: T[]
): Promise<T[]> {
  try {
    const colRef = collection(db, collectionName);
    const snapshot = await getDocs(colRef);
    if (snapshot.empty) {
      console.log(`Seeding collection '${collectionName}' with ${defaultData.length} items...`);
      const batch = writeBatch(db);
      defaultData.forEach((item) => {
        const docRef = doc(db, collectionName, item.id);
        batch.set(docRef, item);
      });
      await batch.commit();
      return defaultData;
    } else {
      const items: T[] = [];
      snapshot.forEach((doc) => {
        items.push(doc.data() as T);
      });
      return items;
    }
  } catch (error) {
    console.error(`Error seeding ${collectionName}:`, error);
    return defaultData;
  }
}

// 1. PRODUCTS
export async function getProducts(): Promise<Product[]> {
  return seedCollectionIfEmpty<Product>('products', APPLE_PRODUCTS);
}

export async function saveProduct(product: Product): Promise<void> {
  const docRef = doc(db, 'products', product.id);
  await setDoc(docRef, product);
}

export async function deleteProduct(id: string): Promise<void> {
  const docRef = doc(db, 'products', id);
  await deleteDoc(docRef);
}

// 2. ARTICLES
export async function getArticles(): Promise<Article[]> {
  return seedCollectionIfEmpty<Article>('articles', BLOG_ARTICLES);
}

export async function saveArticle(article: Article): Promise<void> {
  const docRef = doc(db, 'articles', article.id);
  await setDoc(docRef, article);
}

export async function deleteArticle(id: string): Promise<void> {
  const docRef = doc(db, 'articles', id);
  await deleteDoc(docRef);
}

// 3. COMMENTS
const DEFAULT_COMMENTS = [
  { id: 'comm-1', articleId: 'blog-1', author: 'Ngọc Mai', content: 'Bài viết rất chi tiết và dễ hiểu! May quá em chuẩn bị làm thẻ ARC.', createdAt: '2026-06-23 09:30', status: 'approved' },
  { id: 'comm-2', articleId: 'blog-2', author: 'Anh Tuấn', content: 'Sóng SIM 4G bên Hàn khỏe thật sự, nhận sim tại KTX cực kỳ tiện lợi luôn ạ.', createdAt: '2026-06-24 10:15', status: 'approved' }
];

export async function getComments(): Promise<any[]> {
  return seedCollectionIfEmpty<any>('comments', DEFAULT_COMMENTS);
}

export async function saveComment(comment: any): Promise<void> {
  const docRef = doc(db, 'comments', comment.id);
  await setDoc(docRef, comment);
}

export async function deleteComment(id: string): Promise<void> {
  const docRef = doc(db, 'comments', id);
  await deleteDoc(docRef);
}

// 4. USER ROLES
const DEFAULT_ROLES = [
  {
    id: 'role-1',
    email: 'cuong.soft86@gmail.com',
    name: 'Cường Soft',
    role: 'Admin',
    grantedAt: '2026-06-24',
    grantedBy: 'Hệ thống'
  },
  {
    id: 'role-2',
    email: 'hoanghiepstore.hanquoc@gmail.com',
    name: 'Hoàng Hiệp Store',
    role: 'Admin',
    grantedAt: '2026-06-24',
    grantedBy: 'Hệ thống'
  },
  {
    id: 'role-3',
    email: 'nhanvien1@hoanghiep.store',
    name: 'Nguyễn Văn A',
    role: 'Nhân viên',
    grantedAt: '2026-06-24',
    grantedBy: 'Admin'
  },
  {
    id: 'role-4',
    email: 'ctv@hoanghiep.store',
    name: 'Trần Thị B',
    role: 'Cộng tác viên',
    grantedAt: '2026-06-24',
    grantedBy: 'Admin'
  }
];

export async function getUserRoles(): Promise<any[]> {
  return seedCollectionIfEmpty<any>('user_roles', DEFAULT_ROLES);
}

export async function saveUserRole(roleObj: any): Promise<void> {
  const docRef = doc(db, 'user_roles', roleObj.id || roleObj.email.replace(/[@.]/g, '_'));
  const data = { ...roleObj, id: roleObj.id || roleObj.email.replace(/[@.]/g, '_') };
  await setDoc(docRef, data);
}

export async function deleteUserRole(id: string): Promise<void> {
  const docRef = doc(db, 'user_roles', id);
  await deleteDoc(docRef);
}

// 5. SIM ORDERS
const DEFAULT_SIMS: SimOrder[] = [
  {
    id: 'sim-init-1',
    fullName: 'NGUYEN HOANG KHANH',
    university: 'Đại học Quốc gia Chungnam',
    kakaoId: 'khanh_chungnam98',
    deliveryAddress: 'Ký túc xá số 4, Room 302, ĐH Chungnam, Daejeon',
    entryDate: '2026-06-25',
    simType: 'free-3months',
    status: 'pending',
    createdAt: '2026-06-22 10:30'
  },
  {
    id: 'sim-init-2',
    fullName: 'TRAN THI KIM OANH',
    university: 'Đại học Hannam',
    kakaoId: 'oanhoanh_korea',
    deliveryAddress: 'Daejeon, Dong-gu, Jowon-dong 242-12',
    entryDate: '2026-06-20',
    simType: 'verified',
    status: 'completed',
    createdAt: '2026-06-19 14:15'
  }
];

export async function getSimOrders(): Promise<SimOrder[]> {
  return seedCollectionIfEmpty<SimOrder>('sim_orders', DEFAULT_SIMS);
}

export async function saveSimOrder(order: SimOrder): Promise<void> {
  const docRef = doc(db, 'sim_orders', order.id);
  await setDoc(docRef, order);
}

export async function deleteSimOrder(id: string): Promise<void> {
  const docRef = doc(db, 'sim_orders', id);
  await deleteDoc(docRef);
}

// 6. WIFI ORDERS
const DEFAULT_WIFIS: WifiOrder[] = [
  {
    id: 'wifi-init-1',
    address: 'Daejeon, Yuseong-gu, Gung-dong 12-1 (One-room)',
    moveDate: '2026-06-24',
    phoneNumber: '010-8849-XXXX',
    speed: '500mbps',
    duration: '3year',
    status: 'pending',
    createdAt: '2026-06-21 16:40'
  }
];

export async function getWifiOrders(): Promise<WifiOrder[]> {
  return seedCollectionIfEmpty<WifiOrder>('wifi_orders', DEFAULT_WIFIS);
}

export async function saveWifiOrder(order: WifiOrder): Promise<void> {
  const docRef = doc(db, 'wifi_orders', order.id);
  await setDoc(docRef, order);
}

export async function deleteWifiOrder(id: string): Promise<void> {
  const docRef = doc(db, 'wifi_orders', id);
  await deleteDoc(docRef);
}

// 7. REPAIR ORDERS
const DEFAULT_REPAIRS: RepairOrder[] = [
  {
    id: 'repair-init-1',
    fullName: 'HOANG GIA HIEN',
    phoneNumber: '010-7729-XXXX',
    kakaoId: 'hien_daejeon',
    deviceModel: 'iPhone 13 Pro',
    serviceType: 'thay-pin',
    note: 'Pin chai còn 76%, có nhu cầu lấy ngay tại tiệm',
    appointmentDate: '2026-06-24',
    status: 'pending',
    createdAt: '2026-06-22 09:15'
  }
];

export async function getRepairOrders(): Promise<RepairOrder[]> {
  return seedCollectionIfEmpty<RepairOrder>('repair_orders', DEFAULT_REPAIRS);
}

export async function saveRepairOrder(order: RepairOrder): Promise<void> {
  const docRef = doc(db, 'repair_orders', order.id);
  await setDoc(docRef, order);
}

export async function deleteRepairOrder(id: string): Promise<void> {
  const docRef = doc(db, 'repair_orders', id);
  await deleteDoc(docRef);
}

// 8. SETTINGS
const DEFAULT_HOMEPAGE_SETTINGS = {
  heroTitle: 'Đồng hành',
  heroHighlight: 'cùng bạn',
  heroTagline: 'ĐỒNG HÀNH TRỌN VẸN CÙNG DU HỌC SINH VIỆT TẠI HÀN',
  heroSubtagline: 'Bespoke Support for Vietnam Students',
  heroDescription: 'Chào mừng thế hệ tân sinh viên! HOANGHIEP.STORE là người bạn đồng hành cuộc sống tin cậy giúp bạn gỡ bỏ mọi bỡ ngỡ ban đầu bằng loạt chính sách trợ sinh siêu hời, dịch vụ hỏa tốc 24 giờ.',
  supportCount: '9,420 / 10,000'
};

const DEFAULT_OTHER_PAGES_SETTINGS = {
  simPageTitle: 'SIM HÀN QUỐC CHO DU HỌC SINH VIỆT',
  simPageSubtitle: 'Đăng ký đơn giản trực tuyến — miễn phí giao hàng tận ký túc xá trường học của bạn. Đã hỗ trợ chuyển đổi thông tin chính chủ nhanh chóng.',
  wifiPageTitle: 'LẮP ĐẶT WIFI CHO DU HỌC SINH TẠI HÀN',
  wifiPageSubtitle: 'Mạng siêu tốc không đặt cọc, thủ tục cực kỳ nhanh gọn bằng hộ chiếu hoặc ARC.',
  hanpassPageTitle: 'TÍCH HỢP THÈ THANH TOÁN HANPASS VIP',
  hanpassPageSubtitle: 'Thẻ thanh toán quốc tế hoàn tiền cực cao dành riêng cho cộng đồng người Việt tại Hàn Quốc.',
  repairPageTitle: 'ĐẶT LỊCH SỬA CHỮA ĐIỆN THOẠI HÀN QUỐC',
  repairPageSubtitle: 'Thay pin, ép kính, khắc phục lỗi phần cứng lấy ngay uy tín nhất.'
};

export async function getSettings(): Promise<{ homepage: any; otherpages: any }> {
  try {
    const homeDocRef = doc(db, 'settings', 'homepage');
    const otherDocRef = doc(db, 'settings', 'otherpages');

    const [homeSnap, otherSnap] = await Promise.all([
      getDoc(homeDocRef),
      getDoc(otherDocRef)
    ]);

    let homepage = DEFAULT_HOMEPAGE_SETTINGS;
    let otherpages = DEFAULT_OTHER_PAGES_SETTINGS;

    if (!homeSnap.exists()) {
      await setDoc(homeDocRef, DEFAULT_HOMEPAGE_SETTINGS);
    } else {
      homepage = homeSnap.data() as typeof DEFAULT_HOMEPAGE_SETTINGS;
    }

    if (!otherSnap.exists()) {
      await setDoc(otherDocRef, DEFAULT_OTHER_PAGES_SETTINGS);
    } else {
      otherpages = otherSnap.data() as typeof DEFAULT_OTHER_PAGES_SETTINGS;
    }

    return { homepage, otherpages };
  } catch (error) {
    console.error('Error fetching settings:', error);
    return { homepage: DEFAULT_HOMEPAGE_SETTINGS, otherpages: DEFAULT_OTHER_PAGES_SETTINGS };
  }
}

export async function saveHomepageSettings(settings: any): Promise<void> {
  const docRef = doc(db, 'settings', 'homepage');
  await setDoc(docRef, settings);
}

export async function saveOtherPagesSettings(settings: any): Promise<void> {
  const docRef = doc(db, 'settings', 'otherpages');
  await setDoc(docRef, settings);
}
