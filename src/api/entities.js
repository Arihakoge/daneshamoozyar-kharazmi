import { base44 } from './base44Client';

export const Query = base44.entities.Query;
export const User = base44.auth;

// اضافه کردن این خطوط مشکل "پیدا نشدن فایل" را حل می‌کند
export const Class = base44.entities.Class;
export const Assignment = base44.entities.Assignment;
export const Submission = base44.entities.Submission;