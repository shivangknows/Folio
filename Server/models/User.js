 const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [60, "Name can't exceed 60 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/\S+@\S+\.\S+/, "Please use a valid email address"],
    },
    password: {
      type: String,
      // NOT required — Google users won't have a password
      minlength: [6, "Password must be at least 6 characters"],
      select: false,
    },

    // ── Google OAuth fields ──────────────────────────────────────────────────
    googleId: {
      type: String,
      default: null,
    },

    avatar: {
      color: {
        type: String,
        default: () => {
          const colors = ["#378ADD", "#1D9E75", "#BA7517", "#D4537E", "#7F77DD"];
          return colors[Math.floor(Math.random() * colors.length)];
        },
      },
      // Google profile picture URL — only set for Google users
      picture: {
        type: String,
        default: null,
      },
    },
  },
  { timestamps: true }
);

// Hash password before saving — skip if no password (Google users)
userSchema.pre("save", async function () {
  if (!this.isModified("password") || !this.password) return;

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare password at login
userSchema.methods.matchPassword = async function (enteredPassword) {
  if (!this.password) return false; // Google-only accounts have no password
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);