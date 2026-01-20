import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  title: { fontSize: 24, fontWeight: 'bold' },

  input: {
    padding: 10,
    marginVertical: 6,
    borderRadius: 6,
  },

  btn: {
    backgroundColor: '#007AFF',
    padding: 12,
    marginVertical: 8,
    borderRadius: 6,
  },

  btnText: { color: '#fff', textAlign: 'center' },

  task: {
    padding: 12,
    marginVertical: 4,
    borderRadius: 6,
  },

  done: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});
