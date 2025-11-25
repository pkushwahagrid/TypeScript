interface newUser {
  readonly myDbId: number; //can't change
  email: string;
  userId: number;
  googleId?: string; //optional
  startTrail: () => string;
}

const user: newUser = {
  myDbId: 12,
  email: "pk@com.in",
  userId: 123,
  startTrail: () => {
    return "trail Started";
  },
};
console.log(user);
