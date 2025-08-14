
enum WeekDays {
    Monday = "Thứ Hai",
    Tuesday = "Thứ Ba",
    Wednesday = "Thứ Tư",
    Thursday = "Thứ Năm",
    Friday = "Thứ Sáu",
    Saturday = "Thứ Bảy",
    Sunday = "Chủ Nhật"
}

const keys = Object.keys(WeekDays);
for (let i = 0; i < keys.length; i++) {
    const day = WeekDays[keys[i] as keyof typeof WeekDays];
    console.log(day);
}

