import { body, check } from "express-validator";

export const profileValidation = [
  body("userName")
    .optional({ values: "falsy" })
    .isString()
    .isLength({ min: 3 })
    .withMessage("invalidName"),
  body("bio")
    .optional({ values: "falsy" })
    .isString()
    .isLength({ max: 500 })
    .withMessage("invalidBio"),
  body("userMail")
    .optional({ values: "falsy" })
    .isEmail()
    .withMessage("invalidMail"),
  // body("email").optional().isEmail().withMessage("invalidMail"),
  body("userPass")
    .optional({ values: "falsy" })
    .isString()
    .isLength({ min: 5 })
    .withMessage("invalidPassword"),
  body("socialLinks.instagram")
    .optional({ values: "falsy" })
    .isURL()
    .withMessage("invalidInstagram"),
  body("socialLinks.facebook")
    .optional({ values: "falsy" })
    .isURL()
    .withMessage("invalidFacebook"),
  body("socialLinks.telegram")
    .optional({ values: "falsy" })
    .isURL()
    .withMessage("invalidTelegram"),
  body("socialLinks.twitter")
    .optional({ values: "falsy" })
    .isURL()
    .withMessage("invalidTwitter"),
  body("socialLinks.youtube")
    .optional({ values: "falsy" })
    .isURL()
    .withMessage("invalidYoutube"),
  body("socialLinks.website")
    .optional({ values: "falsy" })
    .isURL()
    .withMessage("invalidWebsite"),
];
