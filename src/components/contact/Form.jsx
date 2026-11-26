"use client";
import toast from "react-hot-toast";
import { useState } from "react";
import { FloppyDisk } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const onSubmit = async (e) => {
    const form = e.currentTarget;
    e.preventDefault();

    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());
    try {
      setLoading(true);

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        toast.success("Message sent successfully!");
        form.reset();
      } else {
         toast.error("Failed to send message!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");

    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <Form className="w-full max-w-96" onSubmit={onSubmit}>
        <Fieldset>
          <Fieldset.Legend className="text-white text-2xl">
            Get In Touch
          </Fieldset.Legend>
          <FieldGroup className="py-6">
            <TextField
              isRequired
              name="name"
              validate={(value) => {
                if (value.length < 3) {
                  return "Name must be at least 3 characters";
                }
                return null;
              }}
            >
              <Label className="text-white">Your Name</Label>
              <Input placeholder="John Doe" />
              <FieldError />
            </TextField>
            <TextField isRequired name="email" type="email">
              <Label className="text-white">Your Email</Label>
              <Input placeholder="john@example.com" />
              <FieldError />
            </TextField>
            <TextField isRequired name="subject">
              <Label className="text-white">Subject</Label>
              <Input placeholder="Subject" />
              <FieldError />
            </TextField>
            <TextField
              isRequired
              name="message"
              validate={(value) => {
                if (value.length < 10) {
                  return "Bio must be at least 10 characters";
                }
                return null;
              }}
            >
              <Label className="text-white">Message</Label>
              <TextArea placeholder="Write your message here..." />
              <Description className="text-white">Minimum 10 characters</Description>
              <FieldError />
            </TextField>
          </FieldGroup>
          <Fieldset.Actions>
            <Button type="submit" isDisabled={loading}>
              <FloppyDisk />
              {loading ? "Sending..." : "Send Message"}
            </Button>
            <Button type="reset" variant="secondary">
              Reset
            </Button>
          </Fieldset.Actions>
        
        </Fieldset>
      </Form>
    </div>
  );
};

export default ContactForm;
