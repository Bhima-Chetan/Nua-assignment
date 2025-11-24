<template>
  <v-app>
    <v-main>
      <v-container>
        <v-card>
          <v-card-title>
            User Management
            <v-spacer></v-spacer>
            <v-text-field
              v-model="search"
              append-icon="mdi-magnify"
              label="Search"
              single-line
              hide-details
            ></v-text-field>
          </v-card-title>
          
          <v-data-table
            :headers="headers"
            :items="users"
            :search="search"
            :items-per-page="25"
            class="elevation-1"
          >
            <template v-slot:item.actions="{ item }">
              <v-icon
                small
                class="mr-2"
                @click="editItem(item)"
              >
                mdi-pencil
              </v-icon>
            </template>
          </v-data-table>
        </v-card>

        <v-dialog v-model="dialog" max-width="500px">
          <v-card>
            <v-card-title>
              <span class="text-h5">Edit User</span>
            </v-card-title>

            <v-card-text>
              <v-container>
                <v-row>
                  <v-col cols="12">
                    <v-text-field
                      v-model="editedItem.name"
                      label="Name"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="editedItem.email"
                      label="Email"
                    ></v-text-field>
                  </v-col>
                  <v-col cols="12">
                    <v-text-field
                      v-model="editedItem.city"
                      label="City"
                    ></v-text-field>
                  </v-col>
                </v-row>
              </v-container>
            </v-card-text>

            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="blue-darken-1" variant="text" @click="close">
                Cancel
              </v-btn>
              <v-btn color="blue-darken-1" variant="text" @click="save">
                Save
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import axios from 'axios';

export default {
  data: () => ({
    dialog: false,
    search: '',
    headers: [
      { title: 'Name', key: 'name' },
      { title: 'Email', key: 'email' },
      { title: 'City', key: 'city' },
      { title: 'Actions', key: 'actions', sortable: false },
    ],
    users: [],
    editedIndex: -1,
    editedItem: {
      uuid: '',
      name: '',
      email: '',
      city: '',
    },
    defaultItem: {
      uuid: '',
      name: '',
      email: '',
      city: '',
    },
  }),

  watch: {
    dialog(val) {
      val || this.close()
    },
  },

  created() {
    this.initialize()
  },

  methods: {
    async initialize() {
      try {
        let response = await axios.get('http://localhost:3000/api/users');
        
        if (response.data.length === 0) {
            await axios.post('http://localhost:3000/api/users/fetch');
            response = await axios.get('http://localhost:3000/api/users');
        }
        
        this.users = response.data;
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    },

    editItem(item) {
      this.editedIndex = this.users.indexOf(item)
      this.editedItem = Object.assign({}, item)
      this.dialog = true
    },

    close() {
      this.dialog = false
      this.$nextTick(() => {
        this.editedItem = Object.assign({}, this.defaultItem)
        this.editedIndex = -1
      })
    },

    async save() {
      if (this.editedIndex > -1) {
        try {
            await axios.put(`http://localhost:3000/api/users/${this.editedItem.uuid}`, {
                name: this.editedItem.name,
                email: this.editedItem.email,
                city: this.editedItem.city
            });
            Object.assign(this.users[this.editedIndex], this.editedItem)
        } catch (error) {
            console.error('Error updating user:', error);
        }
      }
      this.close()
    },
  },
}
</script>
