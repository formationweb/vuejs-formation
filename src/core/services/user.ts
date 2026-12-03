import axios from "axios";
import type { User } from "../interfaces/user";

export type UserPayload = {
  name: string;
  email: string;
};

const URL = "https://jsonplaceholder.typicode.com/users";

export class UserService {
  async getAll(): Promise<User[]> {
    const res = await axios.get(URL);
    return res.data;
  }
  async delete(id: number): Promise<void> {
    await axios.delete(URL + "/" + id);
  }
  async create(payload: UserPayload): Promise<User> {
    const res = await axios.post(URL, payload);
    return res.data;
  }
  async get(id: number): Promise<User> {
    const res = await axios.get(URL + "/" + id);
    return res.data;
  }
  async update(id: number, payload: UserPayload) {
    const res = await axios.put(URL + '/' + id, payload);
    return res.data;
  }
}
