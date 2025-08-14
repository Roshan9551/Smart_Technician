import jwt from 'jsonwebtoken';
export const generateTokenAndSetCookie = (res,techncianId) => {
    const token = jwt.sign({id:techncianId},process.env.JWT_SECRET,{
        expiresIn: '7d'
    });

    res.cookie("token", token,{
        httpOnly:true,
        seccure:process.env.NOE_ENV === "production",
        sameSize : "Strict",
        maxAge: 7*24*60*60*1000

    })

    return token;
};
