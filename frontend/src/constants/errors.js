//IMPORTANT: Keep these ERROR_CODES constants in sync with the ones found in backend/constants/errors.py

export const ERROR_CODES = {
  USER_NOT_FOUND: "USER_NOT_FOUND",
  NO_SUBMISSIONS: "NO_SUBMISSIONS",
  NO_COMMENTS: " NO_COMMENTS",
  NETWORK_ERROR: "NETWORK_ERROR",
  UNKNOWN_ERROR: "UNKNOWN_ERROR",
  ADMIN_REQUIRED: "ADMIN_REQUIRED"
};

//ERROR_MESSAGES: For frontend only

export const ERROR_MESSAGES = {
  USER_NOT_FOUND: "No user found",
  NO_SUBMISSIONS: "No submissions found",
  NO_COMMENTS: "No comments found",
  NETWORK_ERROR: "Network error",
  UNKNOWN_ERROR: "Something went wrong.",
  ADMIN_REQUIRED: "Administrator level access is required"
};