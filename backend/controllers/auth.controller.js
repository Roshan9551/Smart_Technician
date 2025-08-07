export const signup = async (req, res) => {
      const {email,password,name} = req.body;
     try {
      if(!email || !password || !name) {
          return res.status(400).json({message: "All fields are required"});
      }

      const userAlreadyExists = await Technician.findOne({email});
      if(userAlreadyExists) {
          return res.status(400).json({message: "User already exists"});
      }

      const verificationCode = generateVerificationCode();
      const newTechnician = await Technician.create({
          email,
          password,
          name
      });

      res.status(201).json({
          message: "Technician registered successfully",
          technician: newTechnician
      });

     } catch (error) {
      
     }
};

export const login = async (req, res) => {
      res.send("Login Page");
};

export const logout = async (req, res) => {
      res.send("Logout Page");
};
