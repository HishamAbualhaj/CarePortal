import Button from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import {
  secondaryFields as input_sec,
  primaryFields as inputs,
} from "@/features/profile/config";
import { faCloudArrowUp, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import type { ProfileViewProps } from "./ProfileView";
type Props = Pick<
  ProfileViewProps,
  | "user"
  | "userData"
  | "userImage"
  | "errors"
  | "isPending"
  | "isResettingPassword"
  | "handleChange"
  | "handleFileChange"
  | "onSave"
  | "onResetPassword"
>;
export default function ProfileDetails({
  user,
  userData,
  userImage,
  errors,
  isPending,
  isResettingPassword,
  handleChange,
  handleFileChange,
  onSave,
  onResetPassword,
}: Props) {
  return (
    <div className="bg-white shadow-main rounded-md py-3">
      <div className="flex lg:flex-row flex-col">
        <div className="">
          <div className="flex flex-col gap-2 text-center py-8 px-16  lg:border-r border-gray-300">
            <div className="relative">
              <div className="cursor-pointer absolute -top-5 right-0">
                <div className="relative flex justify-center">
                  <FontAwesomeIcon className="text-3xl" icon={faCloudArrowUp} />
                  <Input
                    onChange={handleFileChange}
                    className="cursor-pointer absolute top-0 left-0 z-10 opacity-0"
                    type="file"
                  />
                </div>
              </div>
              {Boolean(userData.image_url) ? (
                userImage ? (
                  <Image
                    alt="profile image"
                    src={userData.image_url ?? ""}
                    objectFit="cover"
                    width={250}
                    height={250}
                  />
                ) : (
                  <Image
                    alt="profile image"
                    src={user?.image_url ?? ""}
                    objectFit="cover"
                    width={250}
                    height={250}
                  />
                )
              ) : (
                <FontAwesomeIcon
                  className="text-8xl bg-gray-200 text-gray-400 w-fit mx-auto rounded-3xl p-5"
                  icon={faUser}
                />
              )}
            </div>

            <div className="text-black">{user?.name}</div>
            <Button
              onClick={onSave}
              disabled={isPending}
              text={isPending ? "Saving..." : "Save profile"}
            />
          </div>
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-center p-5 border-b border-gray-300">
            <div className="text-gray-500 font-bold">General Information</div>
            <Button
              type="close"
              text="Reset password"
              onClick={onResetPassword}
              disabled={isResettingPassword}
            />
          </div>

          <div className="flex max-md:flex-col gap-3 justify-between md:items-center p-5 border-b border-gray-300">
            {inputs.map((input, i) => (
              <div key={i} className="flex flex-col gap-1 flex-1">
                <label htmlFor={input.id} className="text-sm text-gray-600">
                  {input.title}
                </label>
                <Input
                  id={input.id}
                  onChange={handleChange}
                  value={userData[input.id] ?? ""}
                  type={input.type}
                  disabled={input.id === "email"}
                  aria-invalid={!!errors[input.id]}
                  aria-describedby={
                    errors[input.id] ? `${input.id}-error` : undefined
                  }
                />
                {errors[input.id] && (
                  <p
                    id={`${input.id}-error`}
                    role="alert"
                    className="text-xs text-red-600"
                  >
                    {errors[input.id]}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="flex max-md:flex-col gap-3 justify-between md:items-center p-5">
            {input_sec.map((input, i) => (
              <div key={i} className="flex flex-col gap-1 flex-1">
                <label htmlFor={input.id} className="text-sm text-gray-600">
                  {input.title}
                </label>
                {input.type === "select" ? (
                  <Select
                    onChange={handleChange}
                    value={userData[input.id] ?? ""}
                    aria-invalid={!!errors[input.id]}
                    aria-describedby={
                      errors[input.id] ? `${input.id}-error` : undefined
                    }
                    id={input.id}
                  >
                    {input.options?.map((option, i) => (
                      <option key={i} value={option}>
                        {option}
                      </option>
                    ))}
                  </Select>
                ) : (
                  <Input
                    id={input.id}
                    onChange={handleChange}
                    value={userData[input.id] ?? ""}
                    type={input.type}
                    disabled={input.id === "email"}
                    aria-invalid={!!errors[input.id]}
                    aria-describedby={
                      errors[input.id] ? `${input.id}-error` : undefined
                    }
                  />
                )}
                {errors[input.id] && (
                  <p
                    id={`${input.id}-error`}
                    role="alert"
                    className="text-xs text-red-600"
                  >
                    {errors[input.id]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
