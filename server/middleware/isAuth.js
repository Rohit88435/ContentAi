import jwt from "jsonwebtoken";

export const isAuth = async (req, res, next) => {
  try {
    const session = req.cookies?.session;

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please Login.",
      });
    }

    const decoded = jwt.verify(session, process.env.JWT_SECRET);

    req.userId = decoded.userId;

    next();
  } catch (error) {
    console.log("isAuth Error");
    return res.status(501).json({
      success: false,
      message: "ISAuthentication Error.",
    });
  }
};
