export const DateUtil = {
  getDateRange(start: Date, end: Date): Date[] {
    const dates = [];
    let currentDate = new Date(start);
    while (currentDate <= end) {
      dates.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return dates;
  },

  // Hàm định dạng ngày thành dạng dd/MM/yyyy
  formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // getMonth() trả về 0-11
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  },

  // Hàm định dạng ngày thành yyyy-MM-dd để so sánh
  formatDateForComparison(date: Date): string {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${year}-${month}-${day}`;
  },
};
