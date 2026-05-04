import * as React from "react";
import { useNotify, useRedirect, Create, SimpleForm, TextInput, Button, useCreate } from "react-admin";

export const PostCreate = () => {
  const notify = useNotify();
  const redirect = useRedirect();
//   const [create, { isPending: isSubmitting }] = useCreate();

  const onSuccess = (data) => {
    notify(`Changes saved`);
    redirect(`/posts/${data.id}`);
  };

  return (
    <Create mutationOptions={{ onSuccess }}>
      <SimpleForm>
        <TextInput source="title" />

        <TextInput source="body" />
      </SimpleForm>

      <Button type="submit" disabled={false}>
        Save
      </Button>
    </Create>
  );
};
