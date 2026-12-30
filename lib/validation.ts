const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const NAME_REGEX = /^[a-zA-Z][a-zA-Z\s'.-]*$/;
const OTP_REGEX = /^\d{6}$/;

export function validateEmail(email: string): string | null {
  const value = email.trim();
  if (!value) return "Email address is required.";
  if (/\s/.test(value)) return "Email address cannot contain spaces.";
  if (!EMAIL_REGEX.test(value)) {
    return "Enter a valid email address (e.g. name@example.com).";
  }
  return null;
}

export function validateName(
  name: string,
  label = "Name",
  minLength = 2
): string | null {
  const value = name.trim();
  if (!value) return `${label} is required.`;
  if (value.length < minLength) {
    return `${label} must be at least ${minLength} character${
      minLength > 1 ? "s" : ""
    }.`;
  }
  if (!NAME_REGEX.test(value)) {
    return `${label} can only contain letters and spaces.`;
  }
  return null;
}

export function validatePhone(phone: string): string | null {
  const value = phone.trim();
  if (!value) return "Phone number is required.";
  const cleaned = value.replace(/[\s\-()]/g, "");
  const digitsOnly = cleaned.startsWith("+") ? cleaned.slice(1) : cleaned;
  if (!/^\d+$/.test(digitsOnly)) {
    return "Phone number can only contain digits (optional leading +).";
  }
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    return "Enter a valid phone number (10 to 15 digits).";
  }
  return null;
}

export function validateSignInPassword(password: string): string | null {
  if (!password) return "Password is required.";
  if (/\s/.test(password)) return "Password cannot contain spaces.";
  if (password.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  return null;
}

export function validateSignUpPassword(password: string): string | null {
  if (!password) return "Password is required.";
  if (/\s/.test(password)) return "Password cannot contain spaces.";
  if (password.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must include at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must include at least one lowercase letter.";
  }
  if (!/\d/.test(password)) {
    return "Password must include at least one number.";
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return "Password must include at least one special character (e.g. @, #, !).";
  }
  return null;
}

export function validateOtp(otp: string): string | null {
  const value = otp.trim();
  if (!value) return "Please enter the 6-digit OTP.";
  if (!OTP_REGEX.test(value)) return "OTP must be exactly 6 digits.";
  return null;
}

export function validateResumeFile(file: File | null): string | null {
  if (!file) return null;
  const allowedExt = /\.(pdf|doc|docx)$/i;
  if (!allowedExt.test(file.name)) {
    return "Resume must be a PDF, DOC, or DOCX file.";
  }
  const maxBytes = 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    return "Resume file size must be 5 MB or less.";
  }
  return null;
}

export function validateDateParts(
  month: string,
  day: string,
  year: string
): string | null {
  if (!month && !day && !year) {
    return "Please enter a complete assessment date (MM / DD / YYYY).";
  }
  if (!/^\d{1,2}$/.test(month) || !/^\d{1,2}$/.test(day) || !/^\d{4}$/.test(year)) {
    return "Enter date as numeric MM / DD / YYYY.";
  }
  const m = Number(month);
  const d = Number(day);
  const y = Number(year);
  if (m < 1 || m > 12) return "Month must be between 01 and 12.";
  if (y < 2025 || y > 2035) return "Enter a valid 4-digit year (2025–2035).";
  const candidate = new Date(y, m - 1, d);
  if (
    candidate.getFullYear() !== y ||
    candidate.getMonth() !== m - 1 ||
    candidate.getDate() !== d
  ) {
    return "Enter a valid calendar date.";
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (candidate < today) {
    return "Assessment date cannot be in the past.";
  }
  return null;
}

export function validateTimeParts(hour: string, minute: string): string | null {
  if (!hour && !minute) {
    return "Please enter a valid assessment time (HH : MM).";
  }
  if (!/^\d{1,2}$/.test(hour) || !/^\d{1,2}$/.test(minute)) {
    return "Enter time as numeric HH : MM.";
  }
  const h = Number(hour);
  const min = Number(minute);
  if (h < 1 || h > 12) return "Hour must be between 01 and 12.";
  if (min < 0 || min > 59) return "Minutes must be between 00 and 59.";
  return null;
}
