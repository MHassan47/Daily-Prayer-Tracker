import { NavigationContainer } from "@react-navigation/native";
import React from "react";
// import { useSelector } from "react-redux";
import AppStack from "./navigators/AppStack";
// import { selectUser } from "./redux/userSlice";

const Routes = () => {
//   const user = useSelector(selectUser);

  return (
    <NavigationContainer>
      {/* {user.id ? <AppStack /> : <AuthStack />} */}
      <AppStack/>
    </NavigationContainer>
  );
};

export default Routes;