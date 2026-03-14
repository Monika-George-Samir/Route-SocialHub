
export default function ValidationMessage({field, isTouched}) {
  return (
    <>
    {/* {console.log(field, isTouched)} */}
     {field && isTouched && (
            <p className="text-red-600">
              {field.message}
            </p>
          )}
    </>
  )
}
