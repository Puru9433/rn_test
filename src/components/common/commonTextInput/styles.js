import { StyleSheet } from "react-native";
import { COLORS, SCREEN } from "../../../constants";

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom : 5
  },
  label: {
    color: COLORS.BLACK,
    fontSize: 16,
    width: SCREEN.WIDTH / 3
  },
  required: {
    color: 'red',
  },
  input: {
    color: COLORS.BLACK,
    fontSize: 16,
    paddingVertical: 8,
    borderWidth: 1,
    flex: 1,
    height: 40
  },
  underline: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorUnderline: {
    backgroundColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginBottom: 5
  },
});

export default styles;