import "./App.css";
// in src/admin/index.tsx
import { Admin, Resource, ListGuesser } from "react-admin";
import jsonServerProvider from "ra-data-json-server";
import { MyLayout } from "./admin/MyLayout";
import { PostShow } from "./admin/Posts/Post";
import { PostEdit } from "./admin/Posts/PostEdit";
import { PostCreate } from "./admin/Posts/PostCreate";

const dataProvider = jsonServerProvider("https://jsonplaceholder.typicode.com");
const App = () => (
  <Admin dataProvider={dataProvider} layout={MyLayout}>
    <Resource
      name="posts"
      list={ListGuesser}
      edit={PostEdit}
      hasEdit={true}
      show={PostShow}
      create={PostCreate}
    />
    <Resource name="comments" list={ListGuesser} />
  </Admin>
);

export default App;
