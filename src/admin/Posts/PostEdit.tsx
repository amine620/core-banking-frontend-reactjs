import { Controller } from "react-hook-form";
import {
  useGetOne,
  useUpdate,
  Title,
  Form,
  useParams,
  useNavigate,
  Button,
  SimpleForm,
  TextInput,
  EditContextProvider,
} from "react-admin";
import { Card, TextField, Stack, MenuItem } from "@mui/material";

export const PostEdit = () => {
  const { id } = useParams();
  const { isPending, data } = useGetOne("posts", { id });
  const [update, { isPending: isSubmitting }] = useUpdate();
  const navigate = useNavigate();
  const onSubmit = (data) => {
    update(
      "posts",
      { id, data },
      {
        onSuccess: () => {
          navigate("/posts");
        },
      }
    );
  };
  if (isPending) return null;
  return (
    <EditContextProvider
      value={{
        record: data,
        isPending,
        save: onSubmit,
        saving: isSubmitting,
      }}
    >
      <div>
        <Title title="posts Edition" />
        <Card>
          <Stack spacing={2}>
            <SimpleForm>
              <TextInput source="title" />

              <TextInput source="body" />
            </SimpleForm>

            <Button type="submit" disabled={isSubmitting}>
              Save
            </Button>
          </Stack>
        </Card>
      </div>
    </EditContextProvider>
  );
};
