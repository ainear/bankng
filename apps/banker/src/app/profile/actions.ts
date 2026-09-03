"use server";

import { prisma } from "@bankng/db";
import { revalidatePath } from "next/cache";
import { requireBankerSession } from "@/modules/auth/server/session";

export async function updateProfileAction(formData: FormData) {
  const session = await requireBankerSession();
  const user = session.user;

  const title = formData.get("title") as string;
  const bio = formData.get("bio") as string;
  const cityName = formData.get("cityName") as string;
  const provinceCode = formData.get("provinceCode") as string;
  const bankId = formData.get("bankId") as string;
  const phonePublic = formData.get("phonePublic") as string;
  const specialties = formData.get("specialties") as string;

  try {
    await prisma.banker.update({
      where: { userId: user.id },
      data: {
        title: title || null,
        bio: bio || null,
        cityName: cityName || null,
        provinceCode: provinceCode || null,
        bankId: bankId || null,
        phonePublic: phonePublic || null,
        specialties: specialties || null,
      },
    });

    revalidatePath("/profile");
    revalidatePath("/");
    return { success: true, message: "Đã cập nhật hồ sơ thành công." };
  } catch (e) {
    console.error(e);
    return { success: false, message: "Có lỗi xảy ra. Vui lòng thử lại." };
  }
}
