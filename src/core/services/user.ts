import type { User } from "../interfaces/user";

export type UserPayload = {
  name: string;
  email: string;
};

const URL = "https://jsonplaceholder.typicode.com/users";

export class UserService {
  async getAll(): Promise<User[]> {
    const res = await fetch(URL);
    return await res.json();
  }
  async delete(id: number): Promise<void> {
    await fetch(URL + "/" + id, { method: "DELETE" });
  }
  async create(payload: UserPayload): Promise<User> {
    const res = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await res.json()
  }
}
