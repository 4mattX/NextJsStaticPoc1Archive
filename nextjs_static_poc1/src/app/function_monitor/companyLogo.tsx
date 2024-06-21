import { Image } from "@nextui-org/react";
import { isInDarkMode } from "../../../shared/isInDarkMode";

export function CompanyLogo({})
{
    let prefersDark = isInDarkMode();

    let logosrc="clevelheader_dark.png";
    if (prefersDark)
    {
        logosrc = "clevelheader.png";
    }

    return (<Image
        src={logosrc}
        radius="md"
        height={50}
        width={150}
      />);
}