export class DB {
    users = [
        {
            id: 1,
            name: 'Silvestre Jesús Guadalupe Gutiérrez',
            age: 21,
            email: '22690406@gmail.com'
        },
        {
            id: 2,
            name: 'Erick Mendez Salinas',
            age: 21,
            email: '22690006@gmail.com'
        },
        {
            id : 3,
            name: 'Jesus Armando  Sanchez Rivera',
            age: 21,
            email: '22690203@gmail.com'
        }
    ];

    //contar usuarios
    counUsers() {
        return this.users.length;
    }

    //obtener todos
    getAll() {
        return this.users;
    }

    //buscar por id
    getById(id: number) {
        return this.users.find(u => u.id === id);
    }

    //agregar usuario
    addUser(user: { id: number, name: string, age: number, email: string }) {
        this.users.push(user);
    }

    //eliminar usuario por id
    deleteUser(id: number) {
        this.users = this.users.filter(u => u.id !== id);
    }

    //editar usuario por id
    editUser(id: number, updatedData: Partial<{ name: string, age: number, email: string }>) {
        const user = this.getById(id);
        if (user) {
            if (updatedData.name !== undefined) user.name = updatedData.name;
            if (updatedData.age !== undefined) user.age = updatedData.age;
            if (updatedData.email !== undefined) user.email = updatedData.email;
        }
    }
}
