import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'vi' | 'en';

interface LanguageState {
    language: Language;
    setLanguage: (lang: Language) => void;
}

export const useLanguageStore = create<LanguageState>()(
    persist(
        (set) => ({
            language: 'vi',
            setLanguage: (lang) => set({ language: lang }),
        }),
        {
            name: 'language-storage',
        }
    )
);

export const translations = {
    vi: {
        heroTitle_1: 'CHỤP ẢNH',
        heroTitle_2: 'LẤY LIỀN',
        heroSub: 'Quét mã, tạo dáng và nhận ảnh nhóm xịn xò.',
        heroSub2: 'Nhanh - Đẹp - Vui! 📸',
        createRoom: 'TẠO PHÒNG CHỤP',
        joinRoom: 'VÀO PHÒNG CÓ SẴN',
        saveMemories: 'Lưu giữ khoảnh khắc cùng nhau',
        startShooting: 'BẮT ĐẦU CHỤP NGAY!',
        preReady: 'Sẵn sàng để tạo dáng chưa? 📸✨',
        room: 'PHÒNG',
        squad: 'NHÓM CHỤP',
        waiting: 'Đang chờ...',
        you: 'BẠN',
        layout: 'Kiểu dáng khung',
        decor: 'Trang trí khung',
        invite: 'Mời đồng bọn! 🚀',
        inviteSub: 'Đưa mã này cho bạn bè hoặc bảo họ quét mã để cùng vào "lên đồ" chụp ảnh nhé!',
        copyLink: 'SAO CHÉP ĐƯỜNG DẪN 📋',
        poseNow: 'Cùng Pose thôi! ✨',
        ready: 'Sẵn sàng chưa?',
        viewfinder: 'Kính ngắm',
        retake: 'Chụp lại',
        confirm: 'CHỐT ẢNH',
        photosLeft: (n: number) => `Ảnh xinh quá! Còn ${n} lần chụp lại 🎮`,
        noRetakes: 'Hết lượt chụp lại rồi, chọn ảnh này nhé! 💪',
        review: 'Xem lại ảnh nè!',
        poseXIN: 'Tạo dáng thật XỊN nào! 📸✨',
        setUpSession: 'Thiết lập buổi chụp ảnh của bạn',
        roomName: 'Tên phòng',
        optional: 'tùy chọn',
        roomNamePlaceholder: 'VD: Tiệc Tốt Nghiệp 2024',
        howTakePhotos: 'Bạn sẽ chụp ảnh như thế nào?',
        multiDevice: 'Mỗi người một máy',
        multiDeviceSub: 'Mọi người dùng điện thoại riêng để tự chụp',
        oneDevice: 'Chung một máy',
        oneDeviceSub: 'Chuyền tay nhau một chiếc máy để chụp',
        enterRoomCode: 'Nhập mã phòng',
        joinSquad: 'Vào nhóm ngay',
        enterNickname: 'Nhập biệt danh của bạn',
        nicknamePlaceholder: 'VD: Bé Dâu 🍓',
        joinRoomBtn: 'VÀO PHÒNG 🚀',
        roomNotFound: 'Không tìm thấy phòng này rồi!',
        roomCodeReq: 'Vui lòng nhập mã phòng nhé!'
    },
    en: {
        heroTitle_1: 'PHOTO',
        heroTitle_2: 'BOOTH',
        heroSub: 'Scan, pose, and get your squad photo.',
        heroSub2: 'Fast - Pretty - Fun! 📸',
        createRoom: 'CREATE ROOM',
        joinRoom: 'JOIN EXISTING ROOM',
        saveMemories: 'Saving memories together',
        startShooting: 'START SHOOTING NOW!',
        preReady: 'Ready for posing? 📸✨',
        room: 'ROOM',
        squad: 'SQUAD',
        waiting: 'Waiting...',
        you: 'YOU',
        layout: 'Photo Layout',
        decor: 'Frame Decoration',
        invite: 'Invite your squad! 🚀',
        inviteSub: 'Share this code or QR with friends to join the photobooth session!',
        copyLink: 'COPY LINK 📋',
        poseNow: 'Let\'s Pose! ✨',
        ready: 'Ready?',
        viewfinder: 'Viewfinder',
        retake: 'Retake',
        confirm: 'CONFIRM',
        photosLeft: (n: number) => `Looking good! ${n} retake${n > 1 ? 's' : ''} left 🎮`,
        noRetakes: 'No more retakes, go with this one! 💪',
        review: 'Review your shot!',
        poseXIN: 'Strike your best pose! 📸✨',
        setUpSession: 'Set up your photobooth session',
        roomName: 'Room name',
        optional: 'optional',
        roomNamePlaceholder: 'e.g., Graduation Party 2024',
        howTakePhotos: 'How will you take photos?',
        multiDevice: 'Everyone on their phone',
        multiDeviceSub: 'Each person scans a QR code and takes their own photo',
        oneDevice: 'One device for all',
        oneDeviceSub: 'Pass the device around — everyone takes turns',
        enterRoomCode: 'Enter Room Code',
        joinSquad: 'Join the Squad',
        enterNickname: 'Enter your nickname',
        nicknamePlaceholder: 'e.g., Cool Cat 🐈',
        joinRoomBtn: 'JOIN ROOM 🚀',
        roomNotFound: 'Room not found!',
        roomCodeReq: 'Please enter a room code!'
    }
};
